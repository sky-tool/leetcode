import lengthOfLongestSubstring from '../003-lengthOfLongestSubstring';

// 测试用例 1
const s1 = "abcabcbb";
console.log('Test 1:', lengthOfLongestSubstring(s1)); // 应该输出 3

// 测试用例 2
const s2 = "bbbbb";
console.log('Test 2:', lengthOfLongestSubstring(s2)); // 应该输出 1

// 测试用例 3
const s3 = "pwwkew";
console.log('Test 3:', lengthOfLongestSubstring(s3)); // 应该输出 3

// 测试用例 4
const s4 = "";
console.log('Test 4:', lengthOfLongestSubstring(s4)); // 应该输出 0

// 测试用例 5
const s5 = "abcdef";
console.log('Test 5:', lengthOfLongestSubstring(s5)); // 应该输出 6