gdjs.Untitled_32scene6Code = {};
gdjs.Untitled_32scene6Code.localVariables = [];
gdjs.Untitled_32scene6Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene6Code.GDrjfdjrkObjects1= [];
gdjs.Untitled_32scene6Code.GDrjfdjrkObjects2= [];
gdjs.Untitled_32scene6Code.GDvnadjqhObjects1= [];
gdjs.Untitled_32scene6Code.GDvnadjqhObjects2= [];
gdjs.Untitled_32scene6Code.GDqksmfgObjects1= [];
gdjs.Untitled_32scene6Code.GDqksmfgObjects2= [];
gdjs.Untitled_32scene6Code.GDenlwlqfObjects1= [];
gdjs.Untitled_32scene6Code.GDenlwlqfObjects2= [];
gdjs.Untitled_32scene6Code.GDvmfptbObjects1= [];
gdjs.Untitled_32scene6Code.GDvmfptbObjects2= [];
gdjs.Untitled_32scene6Code.GDdhslsfObjects1= [];
gdjs.Untitled_32scene6Code.GDdhslsfObjects2= [];
gdjs.Untitled_32scene6Code.GDdhrmfObjects1= [];
gdjs.Untitled_32scene6Code.GDdhrmfObjects2= [];


gdjs.Untitled_32scene6Code.asyncCallback12364780 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32scene6Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("enlwlqf"), gdjs.Untitled_32scene6Code.GDenlwlqfObjects2);
gdjs.copyArray(runtimeScene.getObjects("qksmfg"), gdjs.Untitled_32scene6Code.GDqksmfgObjects2);
{for(var i = 0, len = gdjs.Untitled_32scene6Code.GDqksmfgObjects2.length ;i < len;++i) {
    gdjs.Untitled_32scene6Code.GDqksmfgObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene6Code.GDenlwlqfObjects2.length ;i < len;++i) {
    gdjs.Untitled_32scene6Code.GDenlwlqfObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
gdjs.Untitled_32scene6Code.localVariables.length = 0;
}
gdjs.Untitled_32scene6Code.idToCallbackMap.set(12364780, gdjs.Untitled_32scene6Code.asyncCallback12364780);
gdjs.Untitled_32scene6Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32scene6Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.2), (runtimeScene) => (gdjs.Untitled_32scene6Code.asyncCallback12364780(runtimeScene, asyncObjectsList)), 12364780, asyncObjectsList);
}
}

}


};gdjs.Untitled_32scene6Code.asyncCallback12366004 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32scene6Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene5", false);
}
gdjs.Untitled_32scene6Code.localVariables.length = 0;
}
gdjs.Untitled_32scene6Code.idToCallbackMap.set(12366004, gdjs.Untitled_32scene6Code.asyncCallback12366004);
gdjs.Untitled_32scene6Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32scene6Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.2), (runtimeScene) => (gdjs.Untitled_32scene6Code.asyncCallback12366004(runtimeScene, asyncObjectsList)), 12366004, asyncObjectsList);
}
}

}


};gdjs.Untitled_32scene6Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("enlwlqf"), gdjs.Untitled_32scene6Code.GDenlwlqfObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene6Code.GDenlwlqfObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene6Code.GDenlwlqfObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Untitled_32scene6Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Untitled_32scene6Code.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.Untitled_32scene6Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene6Code.GDrjfdjrkObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDrjfdjrkObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDvnadjqhObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDvnadjqhObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDqksmfgObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDqksmfgObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDenlwlqfObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDenlwlqfObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDvmfptbObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDvmfptbObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDdhslsfObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDdhslsfObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDdhrmfObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDdhrmfObjects2.length = 0;

gdjs.Untitled_32scene6Code.eventsList2(runtimeScene);
gdjs.Untitled_32scene6Code.GDrjfdjrkObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDrjfdjrkObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDvnadjqhObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDvnadjqhObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDqksmfgObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDqksmfgObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDenlwlqfObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDenlwlqfObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDvmfptbObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDvmfptbObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDdhslsfObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDdhslsfObjects2.length = 0;
gdjs.Untitled_32scene6Code.GDdhrmfObjects1.length = 0;
gdjs.Untitled_32scene6Code.GDdhrmfObjects2.length = 0;


return;

}

gdjs['Untitled_32scene6Code'] = gdjs.Untitled_32scene6Code;
