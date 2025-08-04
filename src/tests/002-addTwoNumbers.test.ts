import addTwoNumbers, { ListNode } from '../002-addTwoNumbers';

// 辅助函数：创建链表
function createLinkedList(arr: number[]): ListNode | null {
    if (arr.length === 0) return null;
    
    const head = new ListNode(arr[0]);
    let current = head;
    
    for (let i = 1; i < arr.length; i++) {
        current.next = new ListNode(arr[i]);
        current = current.next;
    }
    
    return head;
}

// 辅助函数：将链表转换为数组
function linkedListToArray(head: ListNode | null): number[] {
    const result: number[] = [];
    let current = head;
    
    while (current !== null) {
        result.push(current.val);
        current = current.next;
    }
    
    return result;
}

// 测试用例 1
// 输入：l1 = [2,4,3], l2 = [5,6,4]
// 输出：[7,0,8]
const l1_1 = createLinkedList([2, 4, 3]);
const l2_1 = createLinkedList([5, 6, 4]);
const result1 = addTwoNumbers(l1_1, l2_1);
console.log('Test 1:', linkedListToArray(result1)); // 应该输出 [7, 0, 8]

// 测试用例 2
// 输入：l1 = [0], l2 = [0]
// 输出：[0]
const l1_2 = createLinkedList([0]);
const l2_2 = createLinkedList([0]);
const result2 = addTwoNumbers(l1_2, l2_2);
console.log('Test 2:', linkedListToArray(result2)); // 应该输出 [0]

// 测试用例 3
// 输入：l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
// 输出：[8,9,9,9,0,0,0,1]
const l1_3 = createLinkedList([9, 9, 9, 9, 9, 9, 9]);
const l2_3 = createLinkedList([9, 9, 9, 9]);
const result3 = addTwoNumbers(l1_3, l2_3);
console.log('Test 3:', linkedListToArray(result3)); // 应该输出 [8, 9, 9, 9, 0, 0, 0, 1]