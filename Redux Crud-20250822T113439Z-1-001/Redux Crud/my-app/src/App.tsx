import React from 'react';
import { Box } from '@mui/material';
import MyCrud from './MyCrud';
import ShowData from "./Components/ShowData"
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import UpdateData from './Components/UpdateData';

function App() {
  return (
    <Box>
      <BrowserRouter>
        <Routes>
           <Route path="/"  element={<MyCrud/>}/>
           <Route path="/Showdata"  element={<ShowData/>}/>
           <Route path ="/Updatedata/:id" element={<UpdateData/>}/>
        </Routes>
      </BrowserRouter>
    </Box>
  );
}

export default App;
