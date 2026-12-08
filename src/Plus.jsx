import React from 'react';
class Plus extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            Num1:0,
            Num2:0
        }

    };

render() {
    return(
        <div>
            <input style={{ width:"100px",height:"50px",fontSize:"30px"}}type="number" value={this.state.Num1} onChange={(e)=>this.setState(
                {
                    Num1:parseInt(e?.target?.value)
                }
                )}/>
            <input style={{width:"100px",height:"50px",fontSize:"30px"}} type="number" value={this.state.Num2} onChange={(e)=>this.setState(
                {
                   Num2:parseInt(e?.target?.value)
                }

            )}/>
            <input style={{ width:"100px",height:"50px",fontSize:"30px"}}type="number" value= {this.state.Num1+this.state.Num2}/>
        </div>
    );
}

}

export default Plus;