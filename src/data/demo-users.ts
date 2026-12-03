export type DemoUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "aluno" | "instrutor";
  expertise: string;
};

// Contas fictícias para apresentar a interface. Credenciais públicas no README.
export const demoUsers: DemoUser[] = [
  {
    id: "aluno-demo",
    name: "Luiz Eduardo Rodrigues do Nascimento",
    email: "aluno@educaif.local",
    password: "aluno123",
    role: "aluno",
    expertise: "",
  },
  {
    id: "instrutor-demo",
    name: "Ana Souza",
    email: "instrutor@educaif.local",
    password: "instrutor123",
    role: "instrutor",
    expertise: "Tecnologia",
  },
];
