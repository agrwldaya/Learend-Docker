#include<bits/stdc++.h>
using namespace std;

// int getlcm(int a,int b){
    
//     if(a>b && a%b==0) return a;
//     if(b>a && b%a==0) return b;

//     return a*b;
// }

int findgcd(int a,int b){
    if(b==0) return a;
    return findgcd(b,a%b);
}

int main(){
    int a,b;
    cout<<"  enter the number a: and b: "<<endl;
    cin>>a>>b;

    int gcdodAandB = findgcd(a,b);
    cout<<"Gcd of a and b is : "<<gcdodAandB<<endl;
}

