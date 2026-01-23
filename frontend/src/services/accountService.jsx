const API_URL = "http://localhost:8080/accounts";


const authHeader = () => ({
  Authorization: `Basic ${localStorage.getItem("auth")}`
});


export const getAllAccounts = async () => {
  const response = await fetch(API_URL, {
    headers: authHeader()
  });

  if (!response.ok) {
    throw new Error("Unauthorized");
  }

  return response.json();
};


export const createAccount = async (account) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader()
    },
    body: JSON.stringify(account)
  });

  if (!response.ok) {
    throw new Error("Failed to create account");
  }

  return response.json();
};


export const deleteAccount = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: authHeader()
  });

  if (!response.ok) {
    throw new Error("Failed to delete account");
  }
};

export const updateAccount = async (id, account) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...authHeader()
    },
    body: JSON.stringify(account)
  });

  if (!response.ok) {
    throw new Error("Failed to update account");
  }

  return response.json();
};
