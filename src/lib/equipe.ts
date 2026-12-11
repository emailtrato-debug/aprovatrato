// Pessoas da equipe Trato que fazem layout. O ID vem do ClickUp (Configurações > Pessoas).
// Quando o cliente pede ajuste, o portal devolve a task para quem, entre estas pessoas,
// comentou por último na task (é o designer que entregou o link do layout).
export const DESIGNERS: { id: number; nome: string }[] = [
  { id: 82177706, nome: "Higor Redivo" },
  { id: 118095980, nome: "Luiz Trato" },
];

// Social media. Quando o cliente aprova, o portal devolve a task para quem, entre estas pessoas,
// comentou por último na task (é quem subiu a arte com #arte). Se nenhuma comentou, vai para as duas.
export const SOCIAL: { id: number; nome: string }[] = [
  { id: 118075980, nome: "Eduarda Linhares Nunes" },
  { id: 44233957, nome: "Alexia Gazapina Matteoni" },
];
