const users = [];
let nextUserId = 1;

export const createUser = async ({ name, email }) => {
  const user = {
    id: nextUserId,
    name,
    email
  };

  nextUserId += 1;
  users.push(user);
  return user;
};

export const getAllUsers = async () => {
  return users;
};

export const getUserById = async (id) => {
  return users.find((user) => user.id === Number(id));
};

export const deleteUser = async (id) => {
  const userIndex = users.findIndex((user) => user.id === Number(id));

  if (userIndex === -1) {
    return null;
  }

  const deletedUsers = users.splice(userIndex, 1);
  return deletedUsers[0];
};
