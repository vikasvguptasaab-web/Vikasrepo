import React from "react";
import axios from "axios";

class Phpdata2 extends React.Component {
  constructor() {
    super();
    this.state = {
      name: "",
      marks1: "",
      marks2: "",
      marks3: "",
      marks4: "",
      marks5: "",
      data: [],
    };
    this.addData = this.addData.bind(this);
  }
  componentDidMount() {
    this.displayData();
  }

  displayData() {
    let f = new FormData();
    f.append("action", "display");

    axios
      .post("http://localhost/php1/phpdata2.php", f)
      .then((res) => {
        console.log(res.data);
        this.setState({ data: res.data });
      })
      .catch((error) => {
        console.log(error);
      });
  }
  addData(evt) {
    evt.preventDefault();
    let f = new FormData();
    f.append("a", this.state.name);
    f.append("b", this.state.marks1);
    f.append("c", this.state.marks2);
    f.append("j", this.state.marks3);
    f.append("e", this.state.marks4);
    f.append("q", this.state.marks5);
    axios
      .post("http://localhost/php1/phpdata2.php", f)
      .then((res) => {
        alert("record inserted");

        this.setState({ data: [...this.state.data, res.data] });
        this.displayData();
      })
      .catch((error) => {
        console.log(error.response || error);
        alert("Error inserting data");
      });
  }
  render() {
    return (
      <div>
        <center>
          <form onSubmit={this.addData}>
            Enter Name:{" "}
            <input
              type="text"
              onChange={(e) => this.setState({ name: e.target.value })}
            />
            <br></br>
            Enter Marks1:
            <input
              type="text"
              onChange={(e) => this.setState({ marks1: e.target.value })}
            />
            <br></br>
            Enter Marks2:
            <input
              type="text"
              onChange={(e) => this.setState({ marks2: e.target.value })}
            />
            <br></br>
            Enter Marks3:
            <input
              type="text"
              onChange={(e) => this.setState({ marks3: e.target.value })}
            />
            <br></br>
            Enter Marks4:
            <input
              type="text"
              onChange={(e) => this.setState({ marks4: e.target.value })}
            />
            <br></br>
            Enter Marks5:
            <input
              type="text"
              onChange={(e) => this.setState({ marks5: e.target.value })}
            />
            <br />
            <br />
            <button type="submit">Add</button>
          </form>
          <table border="1" width="60%">
            <thead>
              {" "}
              <tr>
                <th>Name</th>
                <th>Marks1</th>
                <th>Marks2</th>
                <th>Marks3</th>
                <th>Marks4</th>
                <th>Marks5</th>
                <th>Total</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {this.state.data.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.marks1}</td>
                  <td>{item.marks2}</td>
                  <td>{item.marks3}</td>
                  <td>{item.marks4}</td>
                  <td>{item.marks5}</td>
                  <td>
                    {parseInt(item.marks1) +
                      parseInt(item.marks2) +
                      parseInt(item.marks3) +
                      parseInt(item.marks4) +
                      parseInt(item.marks5)}
                  </td>
                  <td>
                    {((parseInt(item.marks1) +
                      parseInt(item.marks2) +
                      parseInt(item.marks3) +
                      parseInt(item.marks4) +
                      parseInt(item.marks5)) /
                      parseInt(900)) *
                      parseInt(100)}
                    %
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </center>
      </div>
    );
  }
}
export default Phpdata2;
