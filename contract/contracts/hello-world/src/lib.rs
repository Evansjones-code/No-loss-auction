#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, token};

#[derive(Clone)]
#[contracttype]
pub enum DataKey {
    Deadline,
    HighestBidder,
    HighestBid,
    TokenAddress,
    IsFinalized,
}

#[contract]
pub struct NoLossAuctionContract;

#[contractimpl]
impl NoLossAuctionContract {
    // 1. Create Auction: Set up the asset token and time deadline
    pub fn create_auction(env: Env, token: Address, deadline: u64) {
        if env.storage().instance().has(&DataKey::TokenAddress) {
            panic!("Auction already initialized");
        }
        env.storage().instance().set(&DataKey::TokenAddress, &token);
        env.storage().instance().set(&DataKey::Deadline, &deadline);
        env.storage().instance().set(&DataKey::HighestBid, &0i128); // Changed to i128
        env.storage().instance().set(&DataKey::IsFinalized, &false);
    }

    // 2. Place Bid: Transfers tokens to contract, automatically refunds the previous highest bidder
    pub fn place_bid(env: Env, bidder: Address, amount: i128) { // Changed to i128
        bidder.require_auth();

        let deadline: u64 = env.storage().instance().get(&DataKey::Deadline).unwrap();
        if env.ledger().timestamp() >= deadline {
            panic!("Auction deadline has passed");
        }

        let current_highest_bid: i128 = env.storage().instance().get(&DataKey::HighestBid).unwrap(); // Changed to i128
        if amount <= current_highest_bid {
            panic!("Bid must be higher than current highest bid");
        }

        let token_addr: Address = env.storage().instance().get(&DataKey::TokenAddress).unwrap();
        let token_client = token::Client::new(&env, &token_addr);

        // Automatically refund the previous leader
        if env.storage().instance().has(&DataKey::HighestBidder) {
            let prev_bidder: Address = env.storage().instance().get(&DataKey::HighestBidder).unwrap();
            token_client.transfer(&env.current_contract_address(), &prev_bidder, &current_highest_bid);
        }

        // Pull the new higher bid tokens into contract custody
        token_client.transfer(&bidder, &env.current_contract_address(), &amount);

        // Update the auction state
        env.storage().instance().set(&DataKey::HighestBidder, &bidder);
        env.storage().instance().set(&DataKey::HighestBid, &amount);
    }

    // 3. Finalize Auction: Send winning bid to the specified receiver/seller after deadline
    pub fn finalize_auction(env: Env, receiver: Address) {
        let deadline: u64 = env.storage().instance().get(&DataKey::Deadline).unwrap();
        if env.ledger().timestamp() < deadline {
            panic!("Auction deadline has not passed yet");
        }

        let is_finalized: bool = env.storage().instance().get(&DataKey::IsFinalized).unwrap();
        if is_finalized {
            panic!("Auction is already finalized");
        }

        let highest_bid: i128 = env.storage().instance().get(&DataKey::HighestBid).unwrap(); // Changed to i128
        let token_addr: Address = env.storage().instance().get(&DataKey::TokenAddress).unwrap();
        let token_client = token::Client::new(&env, &token_addr);

        // Pay the seller/receiver
        token_client.transfer(&env.current_contract_address(), &receiver, &highest_bid);
        env.storage().instance().set(&DataKey::IsFinalized, &true);
    }

    // 4. Cancel Auction: Only allowed if absolutely zero bids have been placed
    pub fn cancel_auction(env: Env) {
        if env.storage().instance().has(&DataKey::HighestBidder) {
            panic!("Cannot cancel auction; active bids exist");
        }
        env.storage().instance().set(&DataKey::IsFinalized, &true);
    }
}


