
export type Education ={
    institution: string;
    degree: string;
    field_of_study: string;
    start_date: string;
    end_date: string;
    description: string;
}
export const educationData: Education[] = [
  {
    institution: "University of Zilina",
    degree: "Master of Science",
    field_of_study: "Applied Mechanics",
    start_date: "2000",
    end_date: "2005",
    description: "Specialized in computational mechanics and numerical methods. Thesis on finite element analysis of composite materials.",
  }
];
