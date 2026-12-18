import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {YearlyPlayerAward} from "@/types/types";
import {RootState} from "@/store/store";

const baseURL = process.env.REACT_APP_API_BASE_URL;

export const playerYearlyAwardsApiSlice = createApi({

    reducerPath: "playerYearlyAwards",

    baseQuery: fetchBaseQuery({
        baseUrl: baseURL,
        prepareHeaders: (headers, { getState }) => {
            const token = (getState() as RootState).token.userAccessToken;
            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }
            return headers;
        },
    }),

    endpoints: (build) => ({

        getPlayerYearlyAwards: build.query<YearlyPlayerAward[], number>({
            query: (playerId) => `/playerYearlyAwards/${playerId}`,
        }),
    }),

});

export const {
    useGetPlayerYearlyAwardsQuery
} = playerYearlyAwardsApiSlice;
