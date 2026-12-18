import React from "react";
import {YearlyPlayerAward} from "@/types/types";
import {Accordion, AccordionDetails, AccordionSummary, Typography} from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import css from "./PlayerYearlyAwards.module.scss";

type PlayerYearlyAwardsProps = {
    awards : YearlyPlayerAward[]
}

const PlayerYearlyAwards = (props: PlayerYearlyAwardsProps) => {
    
    if (props.awards.length === 0) {
        return <></>;
    }
    
    return (
        <div>
            <h3>Awards</h3>
            <Accordion className={css.additionalInfo}>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                >
                    <Typography component="span">Awards</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    {props.awards.length > 0 && (
                        <ul>
                            {props.awards.map((award, index) => (
                                <li key={index}>{`${award.year} - ${award.award}`}</li>
                            ))}
                        </ul>
                    )}
                </AccordionDetails>
            </Accordion>
        </div>
    );
}

export default PlayerYearlyAwards;
