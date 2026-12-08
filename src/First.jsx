import React from 'react';

class States extends React.Component{
            constructor(props){
                super(props);

                this.state={
                       header:"Header from states",
                       content:"Content from states" 
                    }
            }
            render(){
                var i = 1;
                return (
                    <div>
                        <h1>{this.state.header}</h1>
                        <h2>{this.state.content}</h2>
                    </div>
                );
            }
        
    }
    export default States;