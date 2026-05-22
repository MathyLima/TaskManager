const API_URL = "http://localhost:8000";
export async function getTasks(){
    const res = await fetch(`${API_URL}/tasks`);
    return res.json();
}

export async function createTask(title:string,description:string){
    const res = await fetch(`${API_URL}/tasks`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
        },
        body: JSON.stringify({
            title,
            description
        }),
    });

    return res.json();
}
export async function updateTaskStatus(
  id: string,
  status: string
) {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      status,
    }),
  });

  return res.json();
}

export async function deleteTask(id: string) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
  });
}