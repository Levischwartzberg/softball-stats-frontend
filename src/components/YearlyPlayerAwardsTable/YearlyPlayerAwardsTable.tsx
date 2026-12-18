import {Table, TableCell, TableHead, TableRow, TextField, InputAdornment} from "@mui/material";
import { YearlyPlayerAward } from "@/types/types";
import css from "./YearlyPlayerAwardsTable.module.scss";
import {Link} from 'react-router-dom';

type YearlyPlayerAwardsTableProps = {
    playerAwards: YearlyPlayerAward[];
}

const YearlyPlayerAwardsTable = (props : YearlyPlayerAwardsTableProps) => {

    if (props.playerAwards.length === 0) {
        return (
            <></>
        );
    }
    
    return (
        <div>
            <h2>Awards</h2>
            <table className={css.yearlyPlayerAwardsTable}>
                <thead>
                <tr className={css.header}>
                    <th>
                        First Name
                    </th>
                    <th>
                        Last Name
                    </th>
                    <th>
                        Award
                    </th>
                </tr>
                </thead>
                <tbody>
                {props.playerAwards.map(playerAward =>
                    <tr>
                        <td>
                            <Link to={`/player/${playerAward.player.id}`}>
                                {playerAward.player.firstName}
                            </Link>
                        </td>
                        <td>
                            <Link to={`/player/${playerAward.player.id}`}>
                                {playerAward.player.lastName}
                            </Link>
                        </td>
                        <td>
                            {playerAward.award}
                        </td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    )
}

export default YearlyPlayerAwardsTable;
