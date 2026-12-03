export type SlackMessage = {
    author: string;
    time: string;
    text: string;
};

export const slackChannel = "wins";

export const slackMessages: SlackMessage[] = [];
