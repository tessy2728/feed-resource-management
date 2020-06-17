import React from 'react';
import { Layout } from './style';

const selectFilter = (props) => {
    return (
        <Layout>
            <div className="mr-3">
                <select
                    name="role"
                    className="mySelect filterSelect"
                    placeholder="Select Role"
                    value={props.value ? props.value: ''}
                    onChange={(e) => props.selected(e.target.value)}
                >
                    {props.options.map((option, index) => {
                        return (
                            <option key={index} value={option.value}>
                                {option.label}
                            </option>
                        );
                    })}
                </select>
            </div>
        </Layout>
    );
};

export default selectFilter;
