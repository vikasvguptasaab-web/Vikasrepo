import React from 'react';

class Mount extends React.Component{
            constructor(props) {
                super(props);
                this.state = {
                    data:"not updated",
                    name: this.props.name,
                    isLoading: false
                }
                console.log("constructor is calling");
            };
               async getData() {
                  this.setState({
                        isLoading:true
            })  


            const response = await fetch("'https://jsonplaceholder.typicode.com/todos/1'")

            this.setState({
                        isLoading:false,
                        data: response
            })  

            }
            componentDidMount(){
                this.getData();
                //this.interval = setinterval(() => this.setStates({ data:"Date.now()"}),5000);
                this.setState({
                        data:"updated"
            })
            console.log("componentDidMount is calling");
        }
                render() {
                console.log("render is calling" , this.state.data);
                return(<div style={{color:"green",fontSize:20,textAlign:"center"}}>
                        <h1>Life Cycle Method : componentDidMount</h1>
                        {this.state.isLoading && <p>Loading...</p>}
                        {/* {!this.state.isLoading && <p>{this.state.data}</p>} */}
                        <input type='text' value={this.state.name} onChange={function (evt) {
                            this.setState({
                                name: evt.target.value
                            })
                        }} />
                        <p>{this.state.name}</p>
                        </div>
                        );
                }

}

export default Mount;