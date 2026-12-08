import React from "react";
import "./Calc.css";
class  Calculator extends React.Component{
    constructor(){
        super();
        this.state={
            value:""
        };
        this.calculate=this.calculate.bind(this);
        this.value=this.value.bind(this);
        this.clear=this.clear.bind(this);
    }
    calculate()
    {
        this.setState({
            value: eval(this.state.value)
    });
    }
    value(event) 
    {
        this.setState({
            value:this.state.value + event.target.value
        });
    }
    clear()
    {
        this.setState({
            value:""
        });
    }
    
    render() {
        return(
                <div className="box">
                    <div className="box2">
                        <input id="box3" type="text" value={this.state.value} readOnly/><br/>
                        <input type="button" value="1" onClick={this.value}/>
                        <input type="button" value="2" onClick={this.value}/>
                        <input type="button" value="3" onClick={this.value}/>
                        <input type="button" value="4" onClick={this.value}/>
                        <input type="button" value="5" onClick={this.value}/>
                        <input type="button" value="6" onClick={this.value}/>
                        <input  type="button" value="7" onClick={this.value}/>
                        <input  type="button" value="8" onClick={this.value}/>
                        <input  type="button" value="9" onClick={this.value}/>
                        <input  type="button" value="0" onClick={this.value}/>
                        <input  type="button" value="00" onClick={this.value}/>
                        <input  type="button" value="+" onClick={this.value}/>
                        <input  type="button" value="-" onClick={this.value}/>
                        <input  type="button" value="/" onClick={this.value}/>
                        <input  type="button" value="%" onClick={this.value}/>
                        <input  type="button" value="*" onClick={this.value}/>
                        <input  type="button" value="AC" onClick={this.clear}/>
                        <input  type="button" value="C" onClick={this.clear}/>
                        <input  type="button" value="." onClick={this.value}/>
                        <input id="equal" type="button" value="=" onClick={this.calculate}/>

                    
                    
                    
                    </div>
                    </div>

        )
        
        
    }

}
export default Calculator;
