import AsyncStateWrapper, {QueryState} from "@/components/common/AsyncStateWrapper";
import TeamStatsTable from "@/components/TeamStatsTable/TeamStatsTable"
import {useParams} from "react-router-dom";
import {useGetYearlyTeamStatsQuery} from "@/store/yearlyTeamStats/yearlyTeamStatsApiSlice";
import {useGetYearlyPlayerAwardsQuery} from "@/store/yearlyPlayerAwards/yearlyPlayerAwards";
import YearlyPlayerAwardsTable from "@/components/YearlyPlayerAwardsTable/YearlyPlayerAwardsTable";

const YearlyTeamStatsPage = () => {

    const {year} = useParams();

    const getYearlyTeamStatsQuery  = useGetYearlyTeamStatsQuery(parseInt(year!));
    const getYearlyPlayerAwardsQuery = useGetYearlyPlayerAwardsQuery(parseInt(year!));

    return (<div className="content">
            <h1>Yearly Stats ({year})</h1>
            <AsyncStateWrapper query={getYearlyTeamStatsQuery as QueryState} >
                <TeamStatsTable playerStatlines={getYearlyTeamStatsQuery.data!} displayWrcPlus={true} />
            </AsyncStateWrapper>
            <AsyncStateWrapper query={getYearlyPlayerAwardsQuery as QueryState} >
                <YearlyPlayerAwardsTable playerAwards={getYearlyPlayerAwardsQuery.data!}></YearlyPlayerAwardsTable>
            </AsyncStateWrapper>
        </div>
    )
}

export default YearlyTeamStatsPage;
