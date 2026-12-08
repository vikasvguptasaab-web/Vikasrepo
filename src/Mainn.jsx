
import React from 'react';
import Swal from 'sweetalert2';
import axios from 'axios';

class Mainn extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            id: '',
            name: '',
            email: '',
            searchName: '',
            page: 1,
            data: []
        };

        this.addFormData = this.addFormData.bind(this);
        this.addformData = this.addformData.bind(this);
        this.searchName = this.searchName.bind(this);
        this.pageChange = this.pageChange.bind(this);
    }

    // LOAD DATA WHEN COMPONENT MOUNTS
    componentDidMount() {
        this.getData();
    }

    // ADD DATA
    addFormData(evt) {
        evt.preventDefault();

        let fd = new FormData();

        fd.append('username', this.state.name);
        fd.append('email', this.state.email);

        axios.post('http://localhost/php1/Data.php', fd)
            .then(res => {
                Swal.fire('Reactjs', res.data.d, 'success');

                this.setState({
                    name: '',
                    email: ''
                });

                this.getData();
            })
            .catch(err => {
                console.log(err);
            });
    }

    // DISPLAY DATA
    getData() {
        axios.get('http://localhost/php1/Data.php', {
            params: {
                page: this.state.page
            }
        })
            .then(res => {
                this.setState({
                    data: res.data
                });
            })
            .catch(err => {
                console.log(err);
            });
    }

    // DELETE DATA
    deleteuser(userid) {
        let fd = new FormData();

        fd.append('deleteid', userid);

        axios.post('http://localhost/php1/Data.php', fd)
            .then(res => {
                this.getData();

                Swal.fire(
                    'Deleted',
                    'User ID ' + userid + ' has been deleted.',
                    'success'
                );
            })
            .catch(err => {
                console.log(err);
            });
    }

    // EDIT DATA
    edituser(userid) {
        let selectedUser = this.state.data.find(
            (item) => item.id == userid
        );

        if (selectedUser) {
            this.setState({
                id: selectedUser.id,
                name: selectedUser.name,
                email: selectedUser.email
            });
        }
    }

    // SEARCH DATA
    searchName(evt) {
        evt.preventDefault();

        axios.get('http://localhost/php1/Data.php', {
            params: {
                s: this.state.searchName
            }
        })
            .then(res => {
                this.setState({
                    data: res.data
                });
            })
            .catch(error => {
                console.log('Error:', error);
            });
    }

    // PAGINATION
    pageChange(p) {
        axios.get('http://localhost/php1/Data.php', {
            params: {
                page: p
            }
        })
            .then(res => {
                this.setState({
                    data: res.data,
                    page: p
                });
            })
            .catch(error => {
                console.log(error);
            });
    }

    // UPDATE DATA
    addformData(evt) {
        evt.preventDefault();

        let fd = new FormData();

        fd.append('updateid', this.state.id);
        fd.append('updateusername', this.state.name);
        fd.append('updateemail', this.state.email);

        axios.post('http://localhost/php1/Data.php', fd)
            .then(res => {
                Swal.fire(
                    'Updated',
                    res.data.d,
                    'success'
                );

                this.setState({
                    id: '',
                    name: '',
                    email: ''
                });

                this.getData();
            })
            .catch(err => {
                console.log(err);
            });
    }

    // RENDER COMPONENT
    render() {
        return (
            <div>

                <center>

                    <h1>
                        <b><u>ADD STUDENT DATA</u></b>
                    </h1>

                    <form onSubmit={this.addFormData}>

                        <input
                            type="hidden"
                            value={this.state.id}
                            readOnly
                        />

                        <input
                            type="text"
                            placeholder="Enter Username"
                            value={this.state.name}
                            onChange={e => this.setState({
                                name: e.target.value
                            })}
                        />

                        <br /><br />

                        <input
                            type="email"
                            placeholder="Enter Email"
                            value={this.state.email}
                            onChange={e => this.setState({
                                email: e.target.value
                            })}
                        />

                        <br /><br />

                        <button type="submit">
                            Add
                        </button>

                        <button
                            type="button"
                            onClick={this.addformData}
                        >
                            Update
                        </button>

                    </form>

                </center>

                <center>

                    <h3>
                        <u><b>DATA OF STUDENT</b></u>
                    </h3>

                    <table border="1" width="50%">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Delete</th>
                                <th>Edit</th>
                            </tr>
                        </thead>

                        <tbody>

                            {this.state.data.map((re) => {

                                return (
                                    <tr key={re.id}>

                                        <td>{re.id}</td>
                                        <td>{re.name}</td>
                                        <td>{re.email}</td>

                                        <td>
                                            <button
                                                type="button"
                                                onClick={() => this.deleteuser(re.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>

                                        <td>
                                            <button
                                                type="button"
                                                onClick={() => this.edituser(re.id)}
                                            >
                                                Edit
                                            </button>
                                        </td>

                                    </tr>
                                );

                            })}

                            <tr>
                                <td colSpan="5">

                                    {[1, 2, 3, 4, 5, 6, 7].map(p => (

                                        <button
                                            key={p}
                                            type="button"
                                            onClick={() => this.pageChange(p)}
                                            disabled={this.state.page === p}
                                        >
                                            {p}
                                        </button>

                                    ))}

                                </td>
                            </tr>

                        </tbody>

                    </table>

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Search Username"
                        value={this.state.searchName}
                        onChange={e => this.setState({
                            searchName: e.target.value
                        })}
                    />

                    <button
                        type="button"
                        onClick={this.searchName}
                    >
                        Search
                    </button>

                </center>

            </div>
        );
    }
}

export default Mainn;
