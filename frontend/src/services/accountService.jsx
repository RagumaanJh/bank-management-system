const API_URL = "http://localhost:8080/accounts";


export const getAllAccounts = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

export const createAccount = async (account) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(account)
  });

  if (!response.ok) {
    throw new Error("Failed to create account");
  }

  return response.json();
};


export const deleteAccount = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
};


export const updateAccount = async (id, account) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(account)
  });

  return response.json();
};
