import dotenv from "dotenv";
import { Router } from 'express';
import { EC2Client, RunInstancesCommand, TerminateInstancesCommand } from "@aws-sdk/client-ec2";
import { addInstance, deleteInstance, getAllInstances } from '../db/migrations.js';

dotenv.config();

const router = new Router();

const client = new EC2Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  }
});

router.post("/create", async (req, res) => {
  try {
    const command = new RunInstancesCommand({
      ImageId: process.env.AMI_ID,
      InstanceType: "t3.micro",
      MinCount: 1,
      MaxCount: 1,
      KeyName: process.env.KEY_NAME,
      SecurityGroupIds: [process.env.SG_ID],
    });

    const result = await client.send(command);
    const instanceId = result.Instances[0].InstanceId;

    await addInstance(instanceId);

    res.json({ instanceId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/terminate/:id", async (req, res) => {
  const instanceId = req.params.id;
  try {
    const command = new TerminateInstancesCommand({
      InstanceIds: [instanceId],
    });

    await client.send(command);

    await deleteInstance(instanceId);

    res.json({ message: 'Successfully terminated!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/instances', async (req, res) => {
  try {
    const instances = await getAllInstances();
    res.json({ instances });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch instances' });
  }
});

export default router;
