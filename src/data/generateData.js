export const generateData = (count = 10000) => {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: `Employee ${index + 1}`,
    email: `employee${index + 1}@gmail.com`,
    department: ["Engineering", "HR", "Sales", "Marketing"][
      Math.floor(Math.random() * 4)
    ],
    salary: Math.floor(Math.random() * 100000) + 30000,
  }));
};