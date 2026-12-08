import React from 'react';

class Unmount extends React.Component {
        constructor(){
            super();
            this.state = {
                show:false

            }
        };
        setNewNumber(){
            this.setState({data: this.state.data + 1})
        }

        render(){
            return(
                <div style={{color:"green",fontSize:20,textAlign:"center"}}>
                    <h1>Component Will Unmount</h1>
                    {this.state.show ? <child/> : null}
                    <button onClick ={() =>{
                        this.setState(
                            {show:!this.state}
                                    )
                                            }
                                    }>
                                        Toggle
                                        </button>
                </div>
            );

        }


}
class Child extends React.Component {
    componentWillUnmount(){
        console.log('Component Will UNMOUNT!');

    }
    Render(){
        return (
            <div>
                <h3>Child Component</h3>
            </div>
        );
        
    }
}
export default Unmount;