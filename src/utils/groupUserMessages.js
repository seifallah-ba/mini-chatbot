
export function groupUserMessages(messages) {
    const groups = [];

    messages.forEach((msg) => {
        const lastGroup = groups[groups.length - 1];
        console.log(lastGroup)

        if (!lastGroup || lastGroup[0].role !== msg.role) {
            groups.push([msg]);
            console.log('new group', groups)
        } else {
            lastGroup.push(msg);
            console.log('lastGroup pushing', lastGroup)
        }
    });
    console.log('final groups', groups)
    return groups;
}