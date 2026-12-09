
const DataList = ({data}) => {
    
  return (
    <ul>
        {data.map((value)=>{
            return <li>{value}</li>
        })}
    </ul>
  );
};

export default DataList;
