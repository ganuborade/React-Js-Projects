import DataList from "./DataList";

const NavigationUi = () => {
  let navigationData =["home","About us","Contact us","Services"]
  return (
    <>
      <DataList data={navigationData}/>
    </>
  );
};

export default NavigationUi;
