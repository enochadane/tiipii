import React from 'react';

const data = [
  {
    date: '22 Dec 2021',
    status: 'Price changes',
    price: '$2000',
    percentage: '+20%',
  },
  {
    date: '15 Jan 2022',
    status: 'New Listing',
    price: '$1800',
    percentage: '-10%',
  },
  {
    date: '5 Feb 2022',
    status: 'Price Reduction',
    price: '$2200',
    percentage: '-15%',
  },
  {
    date: '18 Feb 2022',
    status: 'Under Offer',
    price: '$2500',
    percentage: '+8%',
  },
  {
    date: '8 Mar 2022',
    status: 'Pending',
    price: '$2400',
    percentage: '+12%',
  },
  {
    date: '25 Mar 2022',
    status: 'Sold',
    price: '$2800',
    percentage: '+25%',
  },
];

const PriceTaxHistoryCard = () => {
  return (
    <div className="w-[768px] md:w-full bg-white pt-5">
      <table className="table-fixed w-full border rounded-xl">
        <thead>
          <tr className="bg-misty-gray">
            {['Date', 'Status', 'Price', 'Percentage'].map((day) => (
              <th key={day} className="p-2 border-r">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-gray-800 border">
          {data.map((row) => (
            <tr key={row.date} className="border">
              <td className="py-2 text-center border-r">{row.date}</td>
              <td className="py-2 text-center border-r">{row.status}</td>
              <td className="py-2 text-center border-r">{row.price}</td>
              <td className="py-2 text-center">{row.percentage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PriceTaxHistoryCard;
