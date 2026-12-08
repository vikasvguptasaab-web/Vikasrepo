

import React from 'react';
import Swal from 'sweetalert2';
import axios from 'axios';

class Pagination extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            id: '',
            name: '',
            marks: '',
            data: []
        };

        this.addFormData = this.addFormData.bind(this);
    }

    addFormData(evt) {

        evt.preventDefault();

        let fd = new FormData();

        fd.append('name', this.state.name);
        fd.append('marks', this.state.marks);

        axios.post('http://localhost/php1/Pagination1.php', fd)
            .then(res => {

                Swal.fire('Reactjs', res.data.d, 'success');

                this.setState({
                    name: '',
                    marks: '',
                    data:[]
                });

                this.getData();
            })
            .catch(err => {
                console.log(err);
            });
    }

    getData() {

        axios.get('http://localhost/php1/Pagination1.php')
            .then(res => {

                console.log("PHP DATA:", res.data);

                this.setState({
                    data: res.data
                });

            })
            .catch(err => {
                console.log(err);
            });
    }

    componentDidMount() {
        this.getData();
    }

    render() {

        return (
            <div>

                <h2>Student Data</h2>
                <center>
                <table border="1" width="70%">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Marks</th>
                        </tr>
                    </thead>

                    <tbody>
                        {this.state.data.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.marks}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>
                        </center>
            </div>
        );
    }
}

export default Pagination;
