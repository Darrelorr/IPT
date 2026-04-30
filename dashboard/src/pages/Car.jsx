import { useState } from 'react';
import Sidebar from './Sidebar';
import './Car.css';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

function Car() {
  const [color, setColor] = useState('blue'); 
  const [year, setYear] = useState(2020);
  const [make, setMake] = useState('Toyota');

  return (
    <div>
      <div>
        <Sidebar />
       <br />
          <h2>Add Car</h2>
          <TextField id="color" label="Make" margin="dense" value={car.make} onChange={handleChange} /><br />
          <TextField id="year" label="Model" margin="dense" value={car.model} onChange={handleChange} /><br />
          <TextField id="Make" label="Year" type="number" margin="dense" value={car.year} onChange={handleChange} /><br />
          <Button variant="contained" onClick={handleAddCar} style={{ marginTop: '10px' }}>Add Car</Button>
        </div>

        <div className="car-preview">
          <h2>Cars Preview</h2>
          {cars.map((c, index) => (
            <div key={index} style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '10px' }}>
              <p><strong>Make:</strong> {c.make}</p>
              <p><strong>Model:</strong> {c.model}</p>
              <p><strong>Year:</strong> {c.year}</p>
            </div>
          ))}
        </div>
    </div>
  );
}

export default Car;