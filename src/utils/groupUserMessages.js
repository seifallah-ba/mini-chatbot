
export function groupUserMessages(messages) {
    const groups = [];

    messages.forEach((msg) => {
        const lastGroup = groups[groups.length - 1];

        if (!lastGroup || lastGroup[0].role !== msg.role) {
            groups.push([msg]);
        } else {
            lastGroup.push(msg);
        }
    });
    return groups;
}