// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

// Uncomment this line to use console.log
// import "hardhat/console.sol";

contract Greeter {
    string text;

    function greet(string memory _text) public {
        text = _text;
    }

    function getGreet()public view returns (string memory){
        return text;
    }
    
}
