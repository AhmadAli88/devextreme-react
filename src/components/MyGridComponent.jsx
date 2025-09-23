import React from "react";
import { DataGrid, Column } from "devextreme-react/data-grid";
import { Button } from "devextreme-react";

// Sample data source
const yourDataSource = [
  { field1: "Value 1", field2: "Value 2" },
  { field1: "Value 3", field2: "Value 4" },
  // Add more rows as needed
];

const MyGridComponent = () => {
  const handleButtonClick = () => {
    console.log("clicked");
  };
  return (
    <div>
      <DataGrid dataSource={yourDataSource}>
        <Column dataField="field1" caption="Field 1" />
        <Column dataField="field2" caption="Field 2" />
        {/* Add more columns as needed */}
      </DataGrid>
      <Button
        text="Click me"
        stylingMode="outlined"
        type="success"
        onClick={handleButtonClick}
      />
    </div>
  );
};

export default MyGridComponent;
