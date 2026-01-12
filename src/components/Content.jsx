import React from 'react';
import Locations from './Locations';
import Cars from './Cars';

const Content = () => (
  <div className="ponuda-container">
    <Locations />
    <hr />
    <Cars />
  </div>
);
export default Content;