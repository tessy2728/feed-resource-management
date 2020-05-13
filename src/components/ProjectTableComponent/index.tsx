import React from 'react';

const ProjectTable = (props) => {
    return (
        <React.Fragment>
            <table className="rwd-table">
                <tbody>
                    <tr>
                        <th>Sl.No</th>
                        <th>Project Name</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                    <tr key={1}>
                        <td data-th="Sl.No">{1 + 1}.</td>
                        <td data-th="Created At">Date</td>
                        <td data-th="Job Knowledge">Name</td>
                        <td data-th="QualityofWork">Type</td>
                        <td data-th="Total Rating">Description</td>
                        <td data-th="status">Status</td>
                        <td data-th="Action">
                            <button className="btn btn-signin view-btn" onClick={() => ({})}>
                                View Comments{' '}
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </React.Fragment>
    );
};

export default ProjectTable;
