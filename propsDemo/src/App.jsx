import { Component } from "react";
import Greeating from "./components/Greeating";

class App extends Component {
  todayClass(){
    return "react Props";
  }
  render() {
    return (
      <>
        <Greeating
        name="Ganu" 
        examples={3}
        msg={this.todayClass()}
        
        obj={{
          name:"ganu",
          age:17,
          study:"B Tech"
        }}

        arr={["1","2","3","4"]}
        
        
        />
      </>
    );
  }
}
export default App;