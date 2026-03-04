export interface Card {
  id: string;
  title: string;
}

export interface Group {
  id: string;
  title: string;
  collapsed: boolean;
  cards: Card[];
}

export interface Column {
  id: string;
  title: string;
  groups: Group[];
}

export interface Connection {
  id: string;
  leftCardId: string;
  rightCardId: string;
}