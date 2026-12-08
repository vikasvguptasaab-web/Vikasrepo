import { Component } from "react";


function Demo1 (props){
            return(
                    <div>
                        <h1>{props.a + props.b}</h1>
                        <p>addition</p>
                    </div>
            )


} 


/*class Demo2 extends Component{
        render(){
            return(
                <div>
                    <h1>{this.props.a+this.props.b}</h1>
                    <p>addition</p>
                    </div>
            )
        
        }
    }*/
export default Demo1;
