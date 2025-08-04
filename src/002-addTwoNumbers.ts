/**
 * 两数相加
 * 
 * 给你两个 非空 的链表，表示两个非负的整数。它们每位数字都是按照 逆序 的方式存储的，
 * 并且每个节点只能存储 一位 数字。
 * 
 * 请你将两个数相加，并以相同形式返回一个表示和的链表。
 * 
 * 你可以假设除了数字 0 之外，这两个数都不会以 0 开头。
 * 
 * 示例 1：
 * 输入：l1 = [2,4,3], l2 = [5,6,4]
 * 输出：[7,0,8]
 * 解释：342 + 465 = 807.
 * 
 * 示例 2：
 * 输入：l1 = [0], l2 = [0]
 * 输出：[0]
 * 
 * 示例 3：
 * 输入：l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
 * 输出：[8,9,9,9,0,0,0,1]
 * 
 * 提示：
 * 每个链表中的节点数在范围 [1, 100] 内
 * 0 <= Node.val <= 9
 * 题目数据保证列表表示的数字不含前导零
 */

// 定义链表节点结构
class ListNode {
    val: number;
    next: ListNode | null;
    
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val === undefined ? 0 : val);
        this.next = (next === undefined ? null : next);
    }
}

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
    // 创建虚拟头节点，方便操作
    const dummyHead = new ListNode(0);
    let current = dummyHead;
    let carry = 0; // 进位
    
    // 遍历两个链表，直到都为空且无进位
    while (l1 !== null || l2 !== null || carry > 0) {
        // 获取当前节点的值（如果节点为空则为0）
        const val1 = l1 !== null ? l1.val : 0;
        const val2 = l2 !== null ? l2.val : 0;
        
        // 计算当前位的和
        const sum = val1 + val2 + carry;
        
        // 计算进位和当前位的值
        carry = Math.floor(sum / 10);
        const digit = sum % 10;
        
        // 创建新节点并连接到结果链表
        current.next = new ListNode(digit);
        current = current.next;
        
        // 移动到下一个节点（如果存在）
        if (l1 !== null) l1 = l1.next;
        if (l2 !== null) l2 = l2.next;
    }
    
    // 返回结果链表（跳过虚拟头节点）
    return dummyHead.next;
}

export default addTwoNumbers;
export { ListNode };