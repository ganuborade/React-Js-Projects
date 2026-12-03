import React from 'react';
import Products from './Products';
import FunctionBased from './FunctionBased';

class App extends React.Component{
    render(){
        return(

            <>
            <h1>Hello React</h1>
            <Products/>
            <FunctionBased/>
            </>
        )
    }
}

export default App;