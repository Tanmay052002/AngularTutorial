import { IUser } from "./user.model"

export const USERDATA: IUser[] = [
    {
        firstName: "Bill",
        lastName: "Gates",
        dob: new Date("Dec 21, 1965"),
        company: "Microsoft Inc",
        isWorking: true,
        income: 100,
        votes: 120,
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU6YRZ-078_S1DCjAW_kOQ3k6I4Bz-LofOI6BGjmdysaUXX94MBrcIV3lF&s=10"
    },
    {
        firstName: "Steve",
        lastName: "Jobs",
        dob: new Date("Feb 24, 1955"),
        company: "Apple Inc",
        isWorking: false,
        income: 150,
        votes: 200,
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbWcFB9CX3izbNnqeCMFV0tel4uVG6jFgSgp2zk8V1rA&s=10"
    },
    {
        firstName: "Sundar",
        lastName: "Pichai",
        dob: new Date("Jun 10, 1972"),
        company: "Google LLC",
        isWorking: true,
        income: 200,
        votes: 180,
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqDsMuMan8c9d01FqfDyPFEBCpNyuMS8gJN_a49TILZANAEDyZtzDIu4Q&s=10"
    }
]