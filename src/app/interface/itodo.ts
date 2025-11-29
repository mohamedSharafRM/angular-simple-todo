export interface ITodo {
    id: number;
    title: string;
    compeleted?  : boolean;
}


export var todosData: ITodo[] = [
    {
         id: 1,
          title: 'Learn Angular',
         compeleted : false 
        },
    { 
        id: 2, title: 'Build an Angular App', compeleted : false 
    },
    {
         id: 3, title: 'Deploy the App' ,compeleted : false
        },
];