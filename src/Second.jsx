import React from 'react';
class Setstates extends React.Component{
    constructor(props){
        super(props)
        this.state = {
            header:"Header from states",
            content:"Content from states"
        }
        this.setStateHandler = this.setStateHandler.bind(this);
    }
    setStateHandler()
    {
        this.setState({
            header:"Header Updated...",
            content:"Content Updated..."
        })
    };
    render(){
        var i = 1;
        return(
            <div>
                <h1>{this.state.header}</h1>
                <h2>{this.state.content}</h2>
                <button onClick = {this.setStatesHandler}>SET STATE</button>
            </div>
        )
    }
}
export default Setstates;