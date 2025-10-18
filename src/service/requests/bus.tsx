import apiClient from '../apiClient';

export const fetchBuses = async (from: string, to: string, date: string) => {
  const { data } = await apiClient.post('/bus/search', { from, to, date });

  return data?.data || [];
};

export const fetchBusDetails = async (busId: string) => {
  console.log('Busid1', busId);
  const { data } = await apiClient.get(`/bus/${busId}`);

  console.log('data', data);

  return data?.data || [];
};

export const fetchUserTickets = async () => {
  console.log("hello 1")
  const {data} = await apiClient.get('/ticket/my-tickets');
  console.log("data",data)
  return data?.tickets;
};

export const bookTicket = async ({
  busId,
  date,
  seatNumbers,
}: {
  busId: string;
  date: string;
  seatNumbers: number[];
}) => {
  const { data } = await apiClient.post('/ticket/book', {
    busId,
    date,
    seatNumbers,
  });
  return data?.ticket;
};
