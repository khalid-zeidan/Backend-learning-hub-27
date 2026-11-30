type ItemID = number | string;
type ItemCategory = 'electronics' | 'books' | 'personal';

enum ItemStatus {
    'Lost' = 'Lost',
    'Found' = 'Found',
    'Returned' = 'Returned'
};

interface LostItem {
    id: ItemID;
    name: string;
    category: ItemCategory;
    status: ItemStatus;
    description?: string;
    readonly reportedAt: Date;
}

function reportItem(id: ItemID, name:string, category:ItemCategory, status:ItemStatus = ItemStatus.Lost): LostItem
{
    let item: LostItem = {
        id: id,
        name: name,
        category: category,
        status: status,
        reportedAt: new Date()
    };

    return item;
}

function findItem(items: LostItem[], id:ItemID): LostItem | undefined
{
    return items.find((item) => {item.id === id});
}

const lostItem1: LostItem = {
    id: 1,
    name: "Harry Potter",
    category: 'books',
    status: ItemStatus.Found,
    description: "magic go brrrr",
    reportedAt: new Date('2026-11-30T16:18:09.489Z')
}

const lostItem2: LostItem = {
    id: 2,
    name: "Dune",
    category: 'books',
    status: ItemStatus.Lost,
    reportedAt: new Date('2024-11-15T16:18:00.489Z')
}

let reportedItems: LostItem[] = [lostItem1, lostItem2];
let location: [string, number] = ["Building 51", 4];
console.log(`The lost item is at ${location[0]}, room number ${location[1]}`);


function safelyFindItem(id: unknown): LostItem | undefined
{
    if((id && typeof id === 'number' && id >= 0) ||
        (id && typeof id === 'string' && id !== ''))
        return findItem(reportedItems, id);
    else
        return undefined;
}

function wrapInResponse<T>(data:T): {success:boolean, data:T}
{
    return {
        success: (data) ? true : false,
        data: data
    }
}

console.log(wrapInResponse(lostItem1));
console.log(wrapInResponse(reportedItems));


function updateItem(item: LostItem, updates: Partial<LostItem>): LostItem
{
    return { ...item, ...updates };
}


class RescueTeam{
    private reportedItems: LostItem[] = [];
    public readonly teamName: string;
    
    constructor(name:string) 
    {
        this.teamName = name;
    }

    addLostItem(item:LostItem) : void{
        reportedItems.push(item);
    }

    displayReportedItems(): void {
        console.log(reportedItems);
    }
}
