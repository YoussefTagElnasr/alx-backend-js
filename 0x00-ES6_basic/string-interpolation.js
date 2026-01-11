export default function getSanFranciscoDescription() {
  const year = 2017;
  const budget = {
    income: '$119,868',
    gdp: '$154.2 billion',
    capita: '$178,479',
  };
    return `As of ${year} it was the seventh-highest income county in the united states
            with a per capita personal income of ${budget.income} as of 2015 , san francisco
            proper had a gdp of ${budget.gdp} and a gdp per capita of ${budget.capita}`;
}
