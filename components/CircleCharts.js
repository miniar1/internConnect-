'use client';
import React,{useState, useEffect , useMemo } from 'react';
import axios from "axios";
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

const CircleCharts = () => {

  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";
      useEffect(() => {
        const fetchInterns = async () => {
          try{ setLoading(true);
               const res = await axios.get(`${API_URL}/api/interns`);
                    setInterns(res.data);
      }
        catch(error){
          console.error('failed to fetch interns',error);
       if (error.response) {
            setError(`HTTP error! status: ${error.response.status}`);
          } else {
            setError(error.message);
          }
        } finally {
          setLoading(false);
        }
      };
    fetchInterns();
     }, []);
  const levelStats = useMemo(() => {
  const total = interns.length;
const counts = interns.reduce((acc, intern) => {
  const level = intern.level?.toLowerCase().trim();

  if (['1er licence', '2nd licence', '3rd licence'].includes(level)) {
    acc.licence += 1;
  } else if (['1er master', '2nd master', 'master'].includes(level)) {
    acc.master += 1;
  } else if (['1st engineering', '2nd engineering', '3rd engineering'].includes(level)) {
    acc.engineering += 1;
  } else if (level === 'doctorat') {
    acc.Doctorat += 1;
  }

  return acc;
}, { licence: 0, master: 0, engineering: 0, Doctorat: 0 });


  return {
    licence: ((counts.licence / total) * 100).toFixed(1),
    master: ((counts.master / total) * 100).toFixed(1),
    engineering: ((counts.engineering / total) * 100).toFixed(1),
    Doctorat:((counts.Doctorat / total) * 100).toFixed(1),
    raw: counts,
  };
}, [interns]);
    const data = {
    labels: ['Licence', 'Master', 'Engineering','Doctorat'],
    datasets: [
      {
        data: [ levelStats.raw.licence,
               levelStats.raw.master,
               levelStats.raw.engineering,
               levelStats.raw.Doctorat,],
        backgroundColor: ['#e3eccbff', '#d7a3d7ff', '#fce3b4ff','#cafffdff'],
        hoverBackgroundColor: ['#dffb99ff', '#ee75eeff', '#ea8d22ff','#7efdf8ff'],
        borderWidth: 0,
       borderRadius:10,
        borderWidth: 2, 
      
      },
    ],
  };

  const options = {
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Intern&apos;s school levels
</h2>
      <div className="h-64 flex items-center justify-center">
        <Doughnut data={data} options={options} />
      </div>
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-indigo-600 rounded-full mr-2"></div>
            <span className="text-sm">Licence</span>
          </div>
          <span className="text-sm font-medium">{levelStats.licence}%</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-sm">Master</span>
          </div>
          <span className="text-sm font-medium">{levelStats.master}%</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
            <span className="text-sm">Engneering</span>
          </div>
          <span className="text-sm font-medium">{levelStats.engineering}%</span>
        </div>
                <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
            <span className="text-sm">Doctorat</span>
          </div>
          <span className="text-sm font-medium">{levelStats.Doctorat}%</span>
        </div>
      </div>
    </div>
  );
};

export default CircleCharts;