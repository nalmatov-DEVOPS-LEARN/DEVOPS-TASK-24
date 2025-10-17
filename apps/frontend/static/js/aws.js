const list = document.getElementById('instances');
const createBtn = document.getElementById('create-instance');
const deleteBtn = document.getElementById('delete-instance');

const API_URL = 'http://192.168.49.2:30080';
const ENDPOINTS = {
  create: '/api/aws/vm/create',
  delete: (id) => `/api/aws/vm/terminate/${id}`,
  list: '/api/aws/vm/instances',
};

createBtn.addEventListener('click', async () => {
  try {
    const res = await fetch(API_URL + ENDPOINTS.create, { method: 'POST' });
    const data = await res.json();
    if (data.instanceId) {
      await fetchInstances();
      alert('EC2 instance created! Instance ID: ' + data.instanceId);
    }
  } catch (error) {
    console.error(error);   
  }
});

async function deleteInstance(instanceId) {
  try {
    const res = await fetch(API_URL + ENDPOINTS.delete(instanceId), { method: 'DELETE' });
    if (res.status === 200) {
      await fetchInstances();
    }
  } catch (error) {
    console.error(error);
  }
}

async function fetchInstances() {
  list.innerHTML = '<span>Загрузка...</span>';
  try {
    const res = await fetch(API_URL + ENDPOINTS.list);
    if (!res.ok) throw new Error('Не удалось получить список инстансов');

    const data = await res.json();
    renderInstances(data.instances);
  } catch (err) {
    console.error(err);
    list.innerHTML =
      `<span style="color:red;">Ошибка: ${err.message}</span>`;
  }
}

function renderInstances(instances) {
  list.innerHTML = '';

  if (instances.length === 0) {
    list.innerHTML = '<span>Нет созданных инстансов</span>';
    return;
  }

  instances.forEach(inst => {
    const item = document.createElement('div');
    item.classList.add('card-body');
    item.innerHTML = `
    <h6 class="card-title">Instance ID: ${inst.instance_id}</h6>
    <p class="blockquote-footer">${new Date(inst.created_at).toLocaleString()}</p>
    <button class="btn btn-outline-danger" onclick={deleteInstance("${inst.instance_id}")}>Удалить</button>
    `;
    list.appendChild(item);
  });
}

fetchInstances();
