import { Component } from "react";

class Greeating extends Component {
  render() {
    return (
      <div>
       <h1>Name is:{this.props.name}</h1>
       <h2>Examples: {this.props.examples}</h2>
       <h3>Message: {this.props.msg}</h3>
       <h2>Counts</h2>
       <ul>

        {this.props.arr.map((value)=>{
            return (

            <li>{value} </li>
        
        );
        })}
       </ul>
       <h2>Objects:{this.props.obj.name}, Age: {this.props.obj.age}, Study: {this.props.obj.study}</h2>
      </div>
    );
  }
}

export default Greeating;



