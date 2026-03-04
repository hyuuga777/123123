import React from 'react';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  age: number;
  location: string;
  category: 'Masculino' | 'Feminino' | 'Não-Binário';
  date: string;
}

export type View = 'dashboard' | 'pega-pega' | 'leads';

export const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'Alex Rivera', phone: '+55 11 99999-9999', age: 28, location: 'São Paulo, SP', category: 'Masculino', date: '2023-10-27 14:30' },
  { id: '2', name: 'Sarah Connor', phone: '+55 21 98888-8888', age: 34, location: 'Rio de Janeiro, RJ', category: 'Feminino', date: '2023-10-27 14:15' },
  { id: '3', name: 'Viktor V', phone: '+55 31 97777-7777', age: 25, location: 'Belo Horizonte, MG', category: 'Não-Binário', date: '2023-10-27 13:50' },
  { id: '4', name: 'Johnny S.', phone: '+55 41 96666-6666', age: 45, location: 'Curitiba, PR', category: 'Masculino', date: '2023-10-27 13:20' },
  { id: '5', name: 'Molly Millions', phone: '+55 51 95555-5555', age: 30, location: 'Porto Alegre, RS', category: 'Feminino', date: '2023-10-27 12:45' },
];
