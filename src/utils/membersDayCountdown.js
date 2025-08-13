import { differenceInMilliseconds } from "date-fns";

//make isMembersDay optional
export const membersDayCountdown = ({ loyaltyCampaign, setIsMembersDay = () => {} }) => {
  const now = new Date();
    
  const happyHours = loyaltyCampaign?.config?.happyHour;
  
  if (!happyHours || happyHours.length === 0) return 0;
  
  const sortedHappyHours = [...happyHours].sort((a, b) => {
    return new Date(a.startAt).getTime() - new Date(b.startAt).getTime();
  });

  
  for (const happyHour of sortedHappyHours) {
    const starting = new Date(happyHour.startAt + "T00:00:00");
    const ending = new Date(happyHour.endAt + "T00:00:00");


    if (now.getTime() < starting.getTime()) {
      setIsMembersDay(false);
      return differenceInMilliseconds(starting, now);
    } 

    else if (now.getTime() < ending.getTime()) {
      setIsMembersDay(true);
      return differenceInMilliseconds(ending, now);
    }
  }
};