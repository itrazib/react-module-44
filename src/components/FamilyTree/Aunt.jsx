import React from 'react';
import Cousine from './Cousine';
import Special from './Special';

const Aunt = () => {
    return (
        <div>
            <h3>Aunt</h3>
            <section className='flex'>
                <Cousine name="Tom Tom"></Cousine>
                <Cousine name="jo Jooo"></Cousine>
            </section>
           
        </div>
    );
};

export default Aunt;