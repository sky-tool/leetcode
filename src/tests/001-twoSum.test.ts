import twoSum from '../001-twoSum';

// 测试用例 1
const nums1 = [2, 7, 11, 15];
const target1 = 9;
console.log('Test 1:', twoSum(nums1, target1)); // 应该输出 [0, 1]

// 测试用例 2
const nums2 = [3, 2, 4];
const target2 = 6;
console.log('Test 2:', twoSum(nums2, target2)); // 应该输出 [1, 2]

// 测试用例 3
const nums3 = [3, 3];
const target3 = 6;
console.log('Test 3:', twoSum(nums3, target3)); // 应该输出 [0, 1]