# TASK 24

## For running

### Installations

1. [Intsall Kubernetes tools:](https://kubernetes.io/docs/tasks/tools/install-kubectl-linux/)

```console
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl.sha256"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

chmod +x kubectl
mkdir -p ~/.local/bin
mv ./kubectl ~/.local/bin/kubectl
```

2. [Install Minikube:](https://minikube.sigs.k8s.io/docs/start/?arch=%2Flinux%2Fx86-64%2Fstable%2Fbinary+download)

```console
curl -LO https://github.com/kubernetes/minikube/releases/latest/download/minikube-linux-amd64
sudo install minikube-linux-amd64 /usr/local/bin/minikube && rm minikube-linux-amd64
```

### Running

```console
minikube start --driver=docker --cpus=2 --memory=6000mb --disk-size=4000mb
```

Create `k8s/config/secrets.yaml` file and enter your secrets:

```console
kubectl apply -f k8s/config/
kubectl apply -f k8s/
```

### Open in browser

```console
MINIKUBE_IP=$(minikube ip)
echo http://$MINIKUBE_IP:30000 # frontend app
echo http://$MINIKUBE_IP:30080 # backend app
```

### Results

![Screenshot image](/images/results.png "Results screen")
