import React from 'react';
import Skill from '../Home/Skill/Skill';
import { Helmet } from 'react-helmet-async';

const Skills = () => {
    return (
        <div>
            <Skill></Skill>
            <Helmet>
                <title>Skills | Rafi Portfolio</title>
            </Helmet>
        </div>
    );
};

export default Skills;