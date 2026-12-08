import React from 'react';
class Setstates extends React.Component{

constructor(props){
    super(props)
        this.state = {
            header:"",
            content:""
        }
        this.setStateHandler = this.setStateHandler.bind(this);
    }
    setStateHandler()
    {
        this.setState({
                header:1,
                content:2    
        });


    }
    render() {
        return(
            <div>
                <h1>{this.state.header}</h1>
                <h2>{this.state.content}</h2>
                <button onClick = {this.setStateHandler} >SUBMIT</button>
            </div>
        )
    }
}
export default Setstates;