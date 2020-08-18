import React from 'react';
import AutoCompleteChip from '../../components/AutoCompleteTags/component';
import { Layout } from './style';

const selectSearchFilter = (props) => {
    const deleteMethod = () => {

    }

    return (
        <Layout>
            <div className="searchable-select">
                <AutoCompleteChip
                    onChange={(item) => {
                        {props.searchTag(item.map(e => e.tag ? e.tag: e))}
                    }}
                    classTag='tags-filter'
                    tagPlaceHolder={props.placeholder || "Filter skills"}
                    clear
                    onDelete={deleteMethod}
                    value={props.skillValue}
                ></AutoCompleteChip>
            </div>
        </Layout>
    );
};

export default selectSearchFilter;
